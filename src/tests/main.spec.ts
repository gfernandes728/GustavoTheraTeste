import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule } from '@nestjs/swagger';

jest.mock('../app.module', () => ({
  AppModule: class AppModule {}
}));

jest.mock('@nestjs/core', () => ({
  NestFactory: {
    create: jest.fn()
  },
}));

jest.mock('@nestjs/swagger', () => ({
  SwaggerModule: {
    createDocument: jest.fn(),
    setup: jest.fn()
  },
  DocumentBuilder: jest.fn().mockImplementation(() => ({
    setTitle: jest.fn().mockReturnThis(),
    setDescription: jest.fn().mockReturnThis(),
    setVersion: jest.fn().mockReturnThis(),
    addBearerAuth: jest.fn().mockReturnThis(),
    build: jest.fn().mockReturnValue({})
  }))
}));

describe('Bootstrap (main.ts)', () => {
  const appMock = {
    useGlobalPipes: jest.fn(),
    use: jest.fn(),
    listen: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();

    (NestFactory.create as jest.Mock).mockResolvedValue(appMock);
  });

  it('deve iniciar a aplicação corretamente', async () => {
    await jest.isolateModulesAsync(async () => {
      await import('../main');
    });

    expect(NestFactory.create).toHaveBeenCalled();

    expect(appMock.useGlobalPipes).toHaveBeenCalledTimes(1);

    const pipeArg = (appMock.useGlobalPipes as jest.Mock).mock.calls[0][0];

    expect(pipeArg).toBeDefined();
    expect(typeof pipeArg).toBe('object');

    expect(pipeArg['validatorOptions'].whitelist).toBe(true);
    expect(pipeArg['isTransformEnabled']).toBe(true);

    expect(appMock.use).toHaveBeenCalled();

    expect(SwaggerModule.createDocument).toHaveBeenCalled();
    expect(SwaggerModule.setup).toHaveBeenCalled();

    expect(appMock.listen).toHaveBeenCalledWith(3000);
  });
});
