import { Injectable, BadRequestException } from '@nestjs/common';
import { MailService } from '../mail/mail.service';
import { db, users } from '../db';
import { eq } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
    constructor(private mailService: MailService) { }

    async register(data: RegisterDto) {
        // 1. Check if email exists
        const existingUser = await db.select().from(users).where(eq(users.email, data.email));

        if (existingUser.length > 0) {
            throw new BadRequestException('Email này đã được sử dụng');
        }

        // 2. Hash password
        const hashedPassword = await bcrypt.hash(data.password, 10);

        // 3. Save user to DB
        const [newUser] = await db.insert(users).values({
            email: data.email,
            password: hashedPassword,
            name: data.name,
        }).returning();

        // 4. Send confirmation email
        // We don't have a token generation logic yet, so we'll generate a dummy one or use a uuid
        // For now, let's assume we send a dummy token or a real one if we had a token service.
        // The prompt asked to call sendUserConfirmation(user, token).
        // I'll generate a random token for now.
        const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

        await this.mailService.sendUserConfirmation(newUser, token);

        return { success: true, message: 'Đăng ký thành công. Vui lòng kiểm tra email.' };
    }
}
