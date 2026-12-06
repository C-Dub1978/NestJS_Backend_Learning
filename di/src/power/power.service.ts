import { Injectable } from '@nestjs/common';

@Injectable()
export class PowerService {
    supplyPower(watts: number) {
        console.log('PowerService :: supplying the following #watts of power: ', watts);
    }
}
