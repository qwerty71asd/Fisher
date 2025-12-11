import stripe
from django.conf import settings
from django.shortcuts import render, redirect
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse, HttpResponse
from django.contrib.auth.decorators import login_required
from .models import Payment

stripe.api_key = settings.STRIPE_SECRET_KEY


@login_required
def create_payment(request):
    """Создание платежа"""
    if request.method == 'POST':
        amount = float(request.POST.get('amount', 10.0))
        amount_kopecks = int(amount * 100)  # конвертируем в копейки

        try:
            # Создаем Payment Intent в Stripe
            intent = stripe.PaymentIntent.create(
                amount=amount_kopecks,
                currency='byn',
                metadata={'user_id': request.user.id},
            )

            # Сохраняем в нашей базе
            payment = Payment.objects.create(
                user=request.user,
                stripe_payment_intent_id=intent.id,
                amount=amount,
                currency='byn',
                status='pending',
                description='Оплата товара'
            )

            return render(request, 'payments/checkout.html', {
                'client_secret': intent.client_secret,
                'stripe_public_key': settings.STRIPE_PUBLIC_KEY,
                'payment': payment,
            })

        except Exception as e:
            return render(request, 'payments/create_payment.html', {'error': str(e)})

    return render(request, 'payments/create_payment.html')


@csrf_exempt
def stripe_webhook(request):
    """Обработка вебхуков от Stripe"""
    # Для учебного проекта оставим простую версию
    return HttpResponse(status=200)


def payment_success(request):
    """Страница успешной оплаты"""
    return render(request, 'payments/success.html')


def payment_cancel(request):
    """Страница отмены оплаты"""
    return render(request, 'payments/cancel.html')