import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { AiService } from './ai.service.js';
import { GenerateMenuDto } from './dto/generate-menu.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('generate-menu')
  generateMenu(@Body() generateMenuDto: GenerateMenuDto) {
    return this.aiService.generateMenuDraft(generateMenuDto.prompt);
  }
}