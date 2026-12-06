import { Test, TestingModule } from '@nestjs/testing';
import { RegulatorServiceService } from './regulator-service.service';

describe('RegulatorServiceService', () => {
  let service: RegulatorServiceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RegulatorServiceService],
    }).compile();

    service = module.get<RegulatorServiceService>(RegulatorServiceService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
