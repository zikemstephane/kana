from rest_framework import permissions

class IsOwnerOrAdmin(permissions.BasePermission):
    """L'utilisateur peut modifier ses propres avis, l'admin peut tout modifier"""
    
    def has_object_permission(self, request, view, obj):
        if request.user and request.user.is_staff:
            return True
        
        if hasattr(obj, 'user'):
            return obj.user.id == request.user.id
        
        return False


class IsAdminOrReadOnly(permissions.BasePermission):
    """L'admin peut tout faire, les autres peuvent seulement lire"""
    
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        user = request.user
        return (
            user
            and user.is_authenticated
            and user.role is not None
            and user.role.name == "Admin"
        )
    
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        user = request.user
        return (
            user
            and user.is_authenticated
            and user.role is not None
            and user.role.name == "Admin"
        )