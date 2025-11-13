from fastapi import FastAPI
from pydantic import BaseModel, Field
import os, requests, uuid,socket
import uvicorn
import time

CONSUL = os.getenv("CONSUL_HTTP_ADDR","http://meownager-consul:8500")
SERVICE_NAME = "donations"
SERVICE_ID = f"{SERVICE_NAME}-{uuid.uuid4()}"

app = FastAPI(
    title="Donations API",
    description="API para gerenciar doações do sistema Meownager",
    version="1.0.0",
    docs_url="/swagger",  # URL personalizada para Swagger UI
    redoc_url="/redoc"    # URL para ReDoc (documentação alternativa)
)

class DonationRequest(BaseModel):
    user_id: int = Field(
        description="ID do usuário doador",
        example=123
    )
    nome: str = Field(
        default="Briatore",
        description="Nome do doador",
        example="João Silva"
    )
    valor: float = Field(
        description="Valor da doação em reais",
        gt=0,  # Maior que 0
        example=50.00
    )
    descricao: str = Field(
        default="",
        description="Descrição opcional da doação",
        example="Doação para ajudar os gatinhos"
    )

def get_outbound_ip() -> str:
    # descobre o IP “de saída”
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("8.8.8.8", 80))
        return s.getsockname()[0]
    finally:
        s.close()

def find_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("", 0))
        return s.getsockname()[1]

@app.get("/donation", 
    summary="Teste de Acesso",
    tags=["Doações"]
)
def test_access():
    return {"mensagem": "A rota GET de doação está funcionando!"}

@app.post("/donation", 
    summary="Criar nova doação",
    description="Cria uma nova doação no sistema",
    response_description="Confirmação da doação criada",
    tags=["Doações"]

)
def mensagem(donation: DonationRequest):
    try: 
        print(f"[INFO] Criando doação: {donation}")
        user=get_user_from_gateway(donation.user_id)
        return {
            "mensagem": f"Olá, {donation.nome}! (FastAPI)",
            "doacao": {
                "valor": donation.valor,
                "usuario": user
            },
        }
    except Exception as e:
        print(f"[ERROR] Erro ao criar doação: {e}")
        return {"erro": "Não foi possível criar a doação no momento."}


def register(addr: str, port: int):
    payload = {
        "ID": SERVICE_ID,
        "Name": SERVICE_NAME,
        "Address": addr,
        "Port": port,
        "Check": {
            "HTTP": f"http://{addr}:{port}/health",
            "Interval": "10s",
            "Timeout": "2s"
        }
    }
    while True:
        try:
            requests.put(f"{CONSUL}/v1/agent/service/register", json=payload, timeout=5)
            print(f"[INFO] Serviço {SERVICE_NAME} registrado no Consul!")
            break
        except requests.exceptions.RequestException as e:
            print(f"[WARN] Consul não disponível ainda, tentando novamente em 3s... ({e})")
            time.sleep(3)

@app.get("/health",
    summary="Health Check",
    description="Verifica se o serviço está funcionando",
    tags=["Monitoramento"]
)
def health(): 
    return {"status": "UP"}


def get_user_from_gateway(user_id: int):
    url = f"http://api-gateway:8080/user-service/{user_id}"
    print(f"[INFO] Buscando usuário {user_id} via gateway ({url})")
    try:
        resp = requests.get(url)
        print(f"[INFO] Resposta do gateway para usuário {user_id}: {resp.text}")
        resp.raise_for_status()
        return resp.json()
    except Exception as e:
        print(f"[WARN] Falha ao buscar usuário {user_id} via gateway ({url}): {e}")
        return None


if __name__ == "__main__":
    addr = os.getenv("SERVICE_ADDRESS", "donation-service")
    port = int(os.getenv("PORT", "8000"))
    CONSUL = os.getenv("CONSUL_HTTP_ADDR", "http://consul:8500")
    register(addr, port)
    uvicorn.run(app, host="0.0.0.0", port=port)


