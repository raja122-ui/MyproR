from django.urls import path
from . import views

urlpatterns = [
    path('clients/', views.client_list, name='client-list'),
    path('reviews/', views.review_list, name='review-list'),
    path('contact/', views.contact_list, name='contact-list'),
    path('skills/', views.skill_list, name='skill-list'),
    path('projects/', views.project_list, name='project-list'),
    path('services/', views.service_list, name='service-list'),
    path('stats/', views.stats, name='stats'),
]
