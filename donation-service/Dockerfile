# === Etapa 1: Imagem base com Python ===
FROM python:3.12-alpine

# Diretório de trabalho dentro do container
WORKDIR /app

# Copiar requirements se houver (vamos criar um para dependências)
COPY requirements.txt .

# Instalar dependências
RUN pip install --no-cache-dir -r requirements.txt

# Copiar todo o código do projeto
COPY . .

# Variáveis de ambiente padrão
ENV CONSUL_HTTP_ADDR=http://meownager-consul:8500
ENV PORT=8000
ENV SERVICE_ADDRESS=0.0.0.0

# Expor porta do serviço
EXPOSE 8000

# Comando para iniciar o FastAPI via Uvicorn
CMD ["python", "main.py"]
