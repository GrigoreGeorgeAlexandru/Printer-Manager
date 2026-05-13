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


PUBLIC_KEY = None

def get_public_key():
    global PUBLIC_KEY
    if PUBLIC_KEY is None:
        PUBLIC_KEY = get_keycloak_public_key()
    return PUBLIC_KEY


def decode_token(token: str):
    try:
        payload = jwt.decode(
            token,
            get_public_key(),
            algorithms=["RS256"],
            options={"verify_aud": False},
        )

        print("JWT OK")
        return payload

    except Exception as e:
        print("JWT ERROR:", e)

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )
        
    
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
):
    payload = decode_token(credentials.credentials)

    print("TOKEN PAYLOAD:")
    print(payload)

    return payload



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