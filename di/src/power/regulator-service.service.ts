import { Injectable } from '@nestjs/common';
import { PowerService } from './power.service.js';

@Injectable()
export class RegulatorServiceService {
    constructor(private powerService: PowerService) {}
}
