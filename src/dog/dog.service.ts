import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
    public getHello(): string {
        return "rr wow-wow ";
    }

    public introduce(): string {
        return 'My name is Olapar';
    }
    public modifyDetail(): string {
        return 'Changed successfully';
    }
}
