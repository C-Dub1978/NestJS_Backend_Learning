import { AppController } from './app.controller.js';
import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
import { ReportsModule } from './reports/reports.module.js';
import { AppService } from './app.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './users/user.entity.js';
import { ReportEntity } from './reports/report.entity.js';


@Module({
  imports: [ UsersModule, ReportsModule, TypeOrmModule.forRoot({
    type: 'better-sqlite3',
    database: 'db.sqlite',
    entities: [UserEntity, ReportEntity], // ALL entities, even though were also using each of them inside a nested ForFeature()
    synchronize: true // ONLY FOR DEVELOPMENT BECAUSE THIS RISKS MESSING UP DATA IN PROD. FOR PROD, YOU WILL WRITE MIGRATIONJ SCRIPTS INSTEAD!
  })],
  controllers: [AppController],
  providers: [AppService],
  exports: [TypeOrmModule]
})
export class AppModule {}
