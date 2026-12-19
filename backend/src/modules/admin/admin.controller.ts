import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { PlanTier, Role } from '@prisma/client';
import { z } from 'zod';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { BillingService } from '../billing/billing.service';
import {
  createGrammarSchema,
  GrammarService,
  updateGrammarSchema,
} from '../grammar/grammar.service';
import type {
  CreateGrammarDto,
  UpdateGrammarDto,
} from '../grammar/grammar.service';
import {
  createKanjiSchema,
  KanjiService,
  updateKanjiSchema,
} from '../kanji/kanji.service';
import type { CreateKanjiDto, UpdateKanjiDto } from '../kanji/kanji.service';
import {
  createLessonSchema,
  updateLessonSchema,
} from '../lessons/lessons.schemas';
import type {
  CreateLessonDto,
  UpdateLessonDto,
} from '../lessons/lessons.schemas';
import { LessonsService } from '../lessons/lessons.service';
import { UsersService } from '../users/users.service';
import {
  createVocabSchema,
  updateVocabSchema,
  VocabularyService,
} from '../vocabulary/vocabulary.service';
import type {
  CreateVocabDto,
  UpdateVocabDto,
} from '../vocabulary/vocabulary.service';

const roleSchema = z.object({ role: z.nativeEnum(Role) });
const planSchema = z.object({
  plan: z.nativeEnum(PlanTier),
  durationDays: z.number().int().positive().optional(),
});
const rejectOrderSchema = z.object({
  reason: z.string().trim().max(300).optional(),
});

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(
    private readonly lessonsService: LessonsService,
    private readonly vocabService: VocabularyService,
    private readonly kanjiService: KanjiService,
    private readonly grammarService: GrammarService,
    private readonly usersService: UsersService,
    private readonly billingService: BillingService,
  ) {}

  // Lessons CRUD
  @Get('lessons')
  listLessons() {
    return this.lessonsService.listAllAdmin();
  }

  @Post('lessons')
  createLesson(
    @Body(new ZodValidationPipe(createLessonSchema)) dto: CreateLessonDto,
  ) {
    return this.lessonsService.create(dto);
  }

  @Patch('lessons/:id')
  updateLesson(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateLessonSchema)) dto: UpdateLessonDto,
  ) {
    return this.lessonsService.update(id, dto);
  }

  @Delete('lessons/:id')
  deleteLesson(@Param('id') id: string) {
    return this.lessonsService.remove(id);
  }

  // Vocabulary CRUD
  @Post('vocabulary')
  createVocab(
    @Body(new ZodValidationPipe(createVocabSchema)) dto: CreateVocabDto,
  ) {
    return this.vocabService.create(dto);
  }

  @Patch('vocabulary/:id')
  updateVocab(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateVocabSchema)) dto: UpdateVocabDto,
  ) {
    return this.vocabService.update(id, dto);
  }

  @Delete('vocabulary/:id')
  deleteVocab(@Param('id') id: string) {
    return this.vocabService.remove(id);
  }

  // Kanji CRUD
  @Post('kanji')
  createKanji(
    @Body(new ZodValidationPipe(createKanjiSchema)) dto: CreateKanjiDto,
  ) {
    return this.kanjiService.create(dto);
  }

  @Patch('kanji/:id')
  updateKanji(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateKanjiSchema)) dto: UpdateKanjiDto,
  ) {
    return this.kanjiService.update(id, dto);
  }

  @Delete('kanji/:id')
  deleteKanji(@Param('id') id: string) {
    return this.kanjiService.remove(id);
  }

  // Grammar CRUD
  @Post('grammar')
  createGrammar(
    @Body(new ZodValidationPipe(createGrammarSchema)) dto: CreateGrammarDto,
  ) {
    return this.grammarService.create(dto);
  }

  @Patch('grammar/:id')
  updateGrammar(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateGrammarSchema)) dto: UpdateGrammarDto,
  ) {
    return this.grammarService.update(id, dto);
  }

  @Delete('grammar/:id')
  deleteGrammar(@Param('id') id: string) {
    return this.grammarService.remove(id);
  }

  // Users management
  @Get('users')
  listUsers() {
    return this.usersService.findAll();
  }

  @Patch('users/:id/role')
  updateUserRole(
    @Param('id') id: string,
    @CurrentUser() actor: AuthUser,
    @Body(new ZodValidationPipe(roleSchema)) body: { role: Role },
  ) {
    return this.usersService.updateRole(id, body.role, actor.id);
  }

  @Patch('users/:id/plan')
  updateUserPlan(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(planSchema))
    body: { plan: PlanTier; durationDays?: number },
  ) {
    return this.usersService.updatePlan(id, body.plan, body.durationDays);
  }

  // Orders management
  @Get('orders')
  listOrders() {
    return this.billingService.listAllOrdersAdmin();
  }

  @Patch('orders/:id/approve')
  approveOrder(@Param('id') id: string) {
    return this.billingService.activateOrder(id);
  }

  @Patch('orders/:id/reject')
  rejectOrder(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(rejectOrderSchema))
    body?: { reason?: string },
  ) {
    return this.billingService.rejectOrder(id, body?.reason);
  }
}
