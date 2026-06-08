import {Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne} from 'typeorm';
import {User} from '../users/users.entity'

@Entity('purchase_order')
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column('decimal', {precision: 10, scale:2})
    amount: number;

    @Column()
    category: string;

    @Column({default: 'Draft'})
    status:string;

    @ManyToOne(() => User, {nullable: true})
    creator_id: User;

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

}