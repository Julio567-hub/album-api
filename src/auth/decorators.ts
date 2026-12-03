import { createParamDecorator, ExecutionContext, SetMetadata } from '@nestjs/common';
import { Rol } from '../usuarios/entities/usuario.entity.js';

export const IS_PUBLIC = 'isPublic';
export const ROLES = 'roles';

// Datos que guardamos dentro del JWT (payload)
export interface UsuarioToken {
  sub: number;
  email: string;
  rol: Rol;
}

// @Public() → la ruta no requiere token
export const Public = () => SetMetadata(IS_PUBLIC, true);

// @Roles(Rol.ADMIN) → solo esos roles pueden entrar
export const Roles = (...roles: Rol[]) => SetMetadata(ROLES, roles);

// @UsuarioActual() → entrega el payload del token (request.usuario)
export const UsuarioActual = createParamDecorator(
  (_data: unknown, context: ExecutionContext): UsuarioToken =>
    context.switchToHttp().getRequest().usuario,
);
