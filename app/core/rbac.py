from fastapi import Depends, HTTPException, status

from app.core.security import get_current_user





def require_role(required_role: str):

    def checker(user=Depends(get_current_user)):

        roles = user.get("realm_access", {}).get("roles", [])

        if required_role not in roles:

            raise HTTPException(

                status_code=status.HTTP_403_FORBIDDEN,

                detail="Insufficient permissions",

            )

        return user



    return checker