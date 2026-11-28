
import json
from decimal import Decimal, InvalidOperation

from django.contrib import messages
from django.core.paginator import Paginator
from django.db import transaction
from django.db.models import Q
from django.shortcuts import render, redirect, get_object_or_404
from django.utils import timezone
from django.utils.dateparse import parse_date

from clients.models import Client
from advocates.models import Advocate
from cases.models import Case
from billing.models import Invoice


def decimal_value(value):
    try:
        return Decimal(str(value or "0"))
    except (InvalidOperation, TypeError, ValueError):
        return Decimal("0")


def date_value(value):
    if not value:
        return None
    return parse_date(value)


def case_create(request):
    clients = Client.objects.all().order_by("name")
    advocates = Advocate.objects.all().order_by("name")

    context = {
        "clients": clients,
        "advocates": advocates,
        "current_year": timezone.localdate().year,
    }

    if request.method == "POST":
        try:
            client = get_object_or_404(Client, pk=request.POST.get("client"))
            advocate = get_object_or_404(Advocate, pk=request.POST.get("advocate"))

            case_year = int(request.POST.get("caseYear") or timezone.localdate().year)
            billing_data = json.loads(request.POST.get("billing_data", "{}"))

            if not isinstance(billing_data, dict):
                raise ValueError("Invalid billing information.")

            custom_charges = billing_data.get("custom_charges", [])
            if not isinstance(custom_charges, list):
                raise ValueError("Invalid custom charges.")

            clean_custom_charges = []
            for charge in custom_charges:
                if not isinstance(charge, dict):
                    continue

                name = str(charge.get("name", "")).strip()
                if not name:
                    raise ValueError("Every custom charge needs a name.")

                amount = decimal_value(charge.get("amount"))
                if amount < 0:
                    raise ValueError("Charge amount cannot be negative.")

                clean_custom_charges.append({
                    "name": name,
                    "type": str(charge.get("type", "Other")),
                    "amount": str(amount),
                })

            with transaction.atomic():
                case = Case.objects.create(
                    client=client,
                    advocate=advocate,
                    case_type=request.POST.get("caseType", ""),
                    case_sub_type=request.POST.get("caseSubType", ""),
                    case_number=request.POST.get("caseNumber", "").strip(),
                    case_year=case_year,
                    complainant=request.POST.get("complainant", "").strip(),
                    opposite_party=request.POST.get("oppositeParty", "").strip(),
                    state=request.POST.get("state", ""),
                    city=request.POST.get("city", "").strip(),
                    court=request.POST.get("court", ""),
                    case_stage=request.POST.get("caseStage", ""),
                    advocate_amount=decimal_value(request.POST.get("advocateAmount")),
                    case_amount=decimal_value(request.POST.get("caseAmount")),
                    allocated_on=date_value(request.POST.get("allocatedOn")),
                    previous_hearing=date_value(request.POST.get("previousHearing")),
                    next_hearing=date_value(request.POST.get("nextHearing")),
                    policy_number=request.POST.get("policyNumber", "").strip(),
                    documents_notes=request.POST.get("notes", "").strip(),
                    case_manager=request.POST.get("caseManager", "").strip(),
                    contest_settlement=request.POST.get("caseToBe", "Contest"),
                    case_assignment=request.POST.get("filingType", "Fresh"),
                    complaint_copy_required=request.POST.get("complaintCopyRequired") == "on",
                    policy_number_required=request.POST.get("policyNumberRequired") == "on",
                )

                Invoice.objects.create(
                    case=case,
                    bill_number=f"CYBR/{case_year}/{case.pk:04d}",
                    bill_date=timezone.localdate(),
                    advocate_fee=decimal_value(billing_data.get("advocate_fee")),
                    initial_fee=decimal_value(billing_data.get("initial_fee")),
                    balance_fee=decimal_value(billing_data.get("balance_fee")),
                    misc_charges=decimal_value(billing_data.get("misc_charges")),
                    certify_copy_charges=decimal_value(billing_data.get("certify_copy_charges")),
                    court_fee=decimal_value(billing_data.get("court_fee")),
                    clerical_fee=decimal_value(billing_data.get("clerical_fee")),
                    other_charges=decimal_value(billing_data.get("other_charges")),
                    custom_charges=clean_custom_charges,
                    notes="Invoice created for case " + str(case),
                )

            messages.success(request, f"Case {case.case_number}/{case.case_year} and its invoice were saved successfully.")
            return redirect("case_create")

        except (ValueError, InvalidOperation, TypeError) as error:
            context["error"] = str(error) or "Please check the entered information."
        except Exception:
            context["error"] = "Unable to save the case. Please check the selected client, advocate and entered details."

    return render(request, "cases/case_form.html", context)


def case_list(request):
    cases = Case.objects.select_related("client", "advocate").all().order_by("-created_at")

    search = request.GET.get("q", "").strip()
    status = request.GET.get("status", "").strip()

    if search:
        cases = cases.filter(
            Q(case_number__icontains=search)
            | Q(complainant__icontains=search)
            | Q(opposite_party__icontains=search)
            | Q(client__name__icontains=search)
            | Q(advocate__name__icontains=search)
        )

    if status in ("Ongoing", "Disposed"):
        cases = cases.filter(status=status)

    paginator = Paginator(cases, 10)
    page_obj = paginator.get_page(request.GET.get("page"))

    return render(request, "cases/case_list.html", {
        "page_obj": page_obj,
        "search": search,
        "selected_status": status,
        "total_cases": Case.objects.count(),
        "ongoing_count": Case.objects.filter(status="Ongoing").count(),
        "disposed_count": Case.objects.filter(status="Disposed").count(),
    })


def case_detail(request, pk):
    case = get_object_or_404(
        Case.objects.select_related("client", "advocate").prefetch_related("invoices", "documents"),
        pk=pk
    )
    return render(request, "cases/case_detail.html", {"case": case})


def case_delete(request, pk):
    case = get_object_or_404(Case, pk=pk)

    if request.method == "POST":
        case.delete()
        messages.success(request, "Case and its related invoice/documents deleted successfully.")
        return redirect("case_list")

    return redirect("case_detail", pk=pk)
