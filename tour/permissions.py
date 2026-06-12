from rest_framework import permissions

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


class IsCreatorOrAdmin(permissions.BasePermission):
    """Le créateur peut modifier, l'admin peut tout faire"""
    
    def has_object_permission(self, request, view, obj):
        if request.user and request.user.is_staff:
            return True
        
        if request.method in permissions.SAFE_METHODS:
            return True
        
        if hasattr(obj, 'created_by'):
            return obj.created_by == request.user
        
        return False