from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='home'),
    path('shop/', views.shop, name='shop'),
    path('exercises/', views.exercises, name='exercises'),
    path('schedule/', views.schedule, name='schedule'),
    path('account/auth/', views.account_auth, name='account_auth'),
    path('account/', views.account, name='account'),
    path('account/logout/', views.logout_view, name='logout'),
    path("trial/success/", views.trial_success_view, name="trial_success"),

    # API для расписания
    path('api/schedule/update/', views.update_schedule, name='update_schedule'),
    path('api/schedule/data/', views.get_schedule_data, name='get_schedule_data'),

    # Редактор статей
    path('editor/articles/', views.article_list, name='article_list'),
    path('editor/articles/create/', views.article_create, name='article_create'),
    path('editor/articles/edit/<int:article_id>/', views.article_edit, name='article_edit'),
    path('editor/articles/delete/<int:article_id>/', views.article_delete, name='article_delete'),
    path('editor/panel/', views.admin_panel, name='admin_panel'),
    path('editor/user/<int:user_id>/role/', views.edit_user_role, name='edit_user_role'),
]