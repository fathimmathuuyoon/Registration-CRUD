from django.urls import path

from new_app import views

urlpatterns = [
    path('RegisterView', views.RegisterView.as_view()),
    path('CustomLoginView', views.CustomLoginView.as_view()),
    path('ProfileView',views.ProfileView),
]