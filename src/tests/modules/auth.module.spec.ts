import { 
    Test, 
    TestingModule 
} from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';

import { AuthModule } from '../../modules/auth.module';
import { AuthService } from '../../services/auth.service';
import { AuthController } from '../../controllers/auth.controller';
import { JwtStrategy } from '../../common/auth/jwt.strategy';

describe('AuthModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [AuthModule]
    }).compile();
  });

  it('deve compilar o módulo corretamente', () => {
    expect(module).toBeDefined();
  });

  it('deve disponibilizar AuthService', () => {
    const service = module.get<AuthService>(AuthService);
    expect(service).toBeInstanceOf(AuthService);
  });

  it('deve disponibilizar AuthController', () => {
    const controller = module.get<AuthController>(AuthController);
    expect(controller).toBeInstanceOf(AuthController);
  });

  it('deve disponibilizar JwtStrategy', () => {
    const strategy = module.get<JwtStrategy>(JwtStrategy);
    expect(strategy).toBeInstanceOf(JwtStrategy);
  });

  it('deve disponibilizar JwtService', () => {
    const jwtService = module.get<JwtService>(JwtService);
    expect(jwtService).toBeInstanceOf(JwtService);
  });
});
