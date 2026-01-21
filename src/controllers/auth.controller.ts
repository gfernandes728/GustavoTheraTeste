import { 
  Post,
  Controller 
} from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';

import { AuthService } from '../services/auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Logar no sistema' })
  login() {
    return this.service.login();
  }
}
