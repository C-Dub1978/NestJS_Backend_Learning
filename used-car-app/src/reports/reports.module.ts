import { Module } from '@nestjs/common';
import { ReportsService } from './reports.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportEntity } from './report.entity.js';

@Module({
    exports: [],
    imports: [TypeOrmModule.forFeature([ReportEntity])],
    providers: [ReportsService]
})
export class ReportsModule {

}
