import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConsultantModule } from './consultants/consultant.module';
import { ProjectModule } from './projects/projects.module';
import { AllocationModule } from './allocation/allocation.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'example',
      database: 'tynpu_allocations',
      autoLoadEntities: true,
      synchronize: true,
    }),
    ConsultantModule,
    ProjectModule,
    AllocationModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
