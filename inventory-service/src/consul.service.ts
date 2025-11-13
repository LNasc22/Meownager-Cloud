import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import Consul from 'consul';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ConsulService implements OnApplicationBootstrap {
  private consul: any;
  private serviceId: string;

  onApplicationBootstrap() {
    this.consul = new Consul({
      host: process.env.CONSUL_HOST || 'localhost',
      port: 8500,
    });

    this.serviceId = `inventory-service-${uuidv4()}`;

    this.registerService();
  }

  private async registerService() {
    try {
      await this.consul.agent.service.register({
        id: this.serviceId,
        name: 'inventory-service',
        address: 'host.docker.internal',
        port: parseInt(process.env.PORT ?? '3001', 10),
        check: {
          http: `http://host.docker.internal:${process.env.PORT ?? 3001}/health`,
          interval: '10s',
        },
      });
      console.log('✅ Serviço registrado no Consul:', this.serviceId);
    } catch (err) {
      console.error('❌ Erro ao registrar serviço no Consul:', err);
    }
  }
}
