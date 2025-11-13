#  MeowNager 

##  Equipe
- Ana Julia Rocha Cezanoski
- Izabelly Mucholowski Ribeiro 
- Kauane Santana da Rosa 
- Lucas Nascimento da Silva 

---

## Contexto Comercial
O **MeowNager** é um sistema de gerenciamento de doações para uma ONG de gatos.  
Ele permite receber e administrar **doações em dinheiro, alimentos, roupas e brinquedos**, além de controlar o estoque e usuários.  

O objetivo deste projeto é migrar a aplicação para uma **arquitetura de microsserviços em cloud**, garantindo escalabilidade, diversidade tecnológica e integração via **Service Discovery + API Gateway**.

---

## Stack Tecnológica
- **Java + Spring Boot** → User Service, API Gateway e Report Service
- **TypeScript (Node.js/NestJS)** → Inventory Service
- **Python (FastAPI)** → Donation Service
- **MySQL** → Banco dos serviços User e Report
- **MongoDB** → Banco dos serviços Donation e Inventory
- **Consul** → Service Discovery
- **Spring Cloud Gateway** → API Gateway
- **Swagger/OpenAPI** → Documentação das APIs
