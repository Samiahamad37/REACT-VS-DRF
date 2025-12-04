from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from .views import RegisterView, UserView, ProfilePicUploadView
from rest_framework_simplejwt.views import TokenObtainPairView

# ...existing code...
urlpatterns = [
    path('signup/', RegisterView.as_view(), name='signup'),
    path('signin/', TokenObtainPairView.as_view(), name='signin'),
    path('user/', UserView.as_view(), name='user'),
    path('profile/upload-pic/', ProfilePicUploadView.as_view(), name='profile-pic-upload'),
]
