import stripe
import json
from django.conf import settings
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.decorators import login_required

stripe.api_key = settings.STRIPE_SECRET_KEY


@csrf_exempt
# @login_required
def create_payment_intent(request):
    """Создание Payment Intent для Stripe"""
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            amount = data.get('amount', 1000)  # в копейках/центах
            product_name = data.get('product_name', 'Товар')
            currency = data.get('currency', 'byn')

            # Конвертируем сумму в копейки (Stripe ожидает целое число)
            amount_in_cents = int(float(amount) * 100)

            # Создаем Payment Intent
            intent = stripe.PaymentIntent.create(
                amount=amount_in_cents,
                currency=currency,
                metadata={
                    'user_id': request.user.id,
                    'product_name': product_name
                }
            )

            return JsonResponse({
                'client_secret': intent.client_secret,
                'amount': amount_in_cents,
                'currency': currency
            })

        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return JsonResponse({'error': 'Метод не разрешен'}, status=405)


@csrf_exempt
@login_required
def payment_success(request):
    """Обработка успешного платежа (сохранение в БД)"""
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            payment_intent_id = data.get('payment_intent_id')
            product = data.get('product')
            amount = data.get('amount')

            # Здесь можно сохранить информацию о платеже в вашу базу данных
            # Например, создать объект Payment в вашей модели

            # Для примера, просто логируем
            print(f"Платеж успешен: {payment_intent_id}, Товар: {product}, Сумма: {amount}")

            return JsonResponse({'status': 'success'})

        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return JsonResponse({'error': 'Метод не разрешен'}, status=405)