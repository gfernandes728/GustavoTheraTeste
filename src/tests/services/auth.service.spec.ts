import { 
    Test, 
    TestingModule 
} from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';

import { AuthService } from '../../services/auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let jwtService: JwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn().mockReturnValue('fake-jwt-token')
          }
        }
      ]
    }).compile();

    service = module.get<AuthService>(AuthService);
    jwtService = module.get<JwtService>(JwtService);
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });

  it('deve retornar um access_token ao fazer login', () => {
    const result = service.login();

    expect(jwtService.sign).toHaveBeenCalledWith({
      username: 'admin',
      sub: 1
    });

    expect(result).toEqual({
      access_token: 'fake-jwt-token'
    });
  });
});
