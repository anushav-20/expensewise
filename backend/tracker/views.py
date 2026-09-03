from datetime import datetime
from django.db.models import Sum
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Category, Expense, Budget
from .serializers import CategorySerializer, ExpenseSerializer, BudgetSerializer, UserSerializer


class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = UserSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class CategoryViewSet(viewsets.ModelViewSet):
    serializer_class = CategorySerializer

    def get_queryset(self):
        return Category.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ExpenseViewSet(viewsets.ModelViewSet):
    serializer_class = ExpenseSerializer

    def get_queryset(self):
        qs = Expense.objects.filter(user=self.request.user)
        month = self.request.query_params.get("month")
        if month:
            qs = qs.filter(date__year=month[:4], date__month=month[5:7])
        return qs

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class BudgetViewSet(viewsets.ModelViewSet):
    serializer_class = BudgetSerializer

    def get_queryset(self):
        return Budget.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def dashboard_summary(request):
    month = request.query_params.get("month", datetime.now().strftime("%Y-%m"))
    expenses = Expense.objects.filter(
        user=request.user, date__year=month[:4], date__month=month[5:7]
    )
    total = expenses.aggregate(total=Sum("amount"))["total"] or 0

    by_category = (
        expenses.values("category__name", "category__icon")
        .annotate(total=Sum("amount"))
        .order_by("-total")
    )

    budget = Budget.objects.filter(user=request.user, month=month).first()

    return Response({
        "month": month,
        "total_spent": total,
        "budget_limit": budget.limit_amount if budget else None,
        "by_category": list(by_category),
    })
