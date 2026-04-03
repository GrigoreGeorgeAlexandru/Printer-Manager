from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    keycloak_server_url: str
    keycloak_realm: str
    keycloak_client_id: str
    database_url: str
    
    class Config:
        env_file = ".env"


settings = Settings() 