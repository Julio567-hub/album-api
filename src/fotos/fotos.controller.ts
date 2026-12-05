import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { FotosService } from './fotos.service.js';
import { CreateFotoDto } from './dto/create-foto.dto.js';
import { UpdateFotoDto } from './dto/update-foto.dto.js';
import { QueryFotosDto } from './dto/query-fotos.dto.js';
import { Public, Roles, UsuarioActual } from '../auth/decorators.js';
import type { UsuarioToken } from '../auth/decorators.js';
import { Rol } from '../usuarios/entities/usuario.entity.js';

@ApiTags('fotos')
@ApiBearerAuth()
@Controller('fotos')
export class FotosController {
  constructor(private readonly fotosService: FotosService) {}

  @Public()
  @Get()
  findAll(@Query() filtro: QueryFotosDto) {
    return this.fotosService.findAll(filtro);
  }

  @Post() // requiere sesión · 201 Created por defecto
  create(@Body() dto: CreateFotoDto, @UsuarioActual() usuario: UsuarioToken) {
    return this.fotosService.create(dto, usuario.sub);
  }

  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.fotosService.findOne(id);
  }

  @Patch(':id') // requiere sesión · solo el autor o un admin
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFotoDto,
    @UsuarioActual() usuario: UsuarioToken,
  ) {
    return this.fotosService.update(id, dto, usuario);
  }

  @Roles(Rol.ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.fotosService.remove(id);
  }
}