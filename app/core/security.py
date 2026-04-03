import requests
from jose import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from app.core.config import settings


security = HTTPBearer()


def get_keycloak_public_key():
    url = f"{settings.keycloak_server_url}/realms/{settings.keycloak_realm}"
    r = requests.get(url)
    r.raise_for_status()
    return "-----BEGIN PUBLIC KEY-----\n" + r.json()["public_key"] + "\n-----END PUBLIC KEY-----"


PUBLIC_KEY = get_keycloak_public_key()


def decode_token(token: str):
    try:
        return jwt.decode(
            token,
            PUBLIC_KEY,
            algorithms=["RS256"],
            options={"verify_aud": False},
            audience=settings.keycloak_client_id,
        )
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )
        
        
    
def get_current_user(

    credentials: HTTPAuthorizationCredentials = Depends(security),

):  
    print("TEST1")
    print("TOKEN PAYLOAD:" + str(decode_token(credentials.credentials))) 
    print("TEST2")
    return decode_token(credentials.credentials)




'''
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def get_current_user(token: str = Depends(oauth2_scheme)):
    """
    Temporary placeholder authentication dependency.

    This will be replaced later with Keycloak JWT validation.
    """

    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
        )

    # TEMP: Fake decoded token payload
    return {
        "sub": "test-user",
        "username": "test",
        "roles": ["admin"]
    }
'''