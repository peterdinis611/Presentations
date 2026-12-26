import { Injectable, NotFoundException, OnModuleInit } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateTodoDto } from "./dto/create-todo.dto";
import { UpdateTodoDto } from "./dto/update-todo.dto";
import { Todo } from "./todo.entity";

@Injectable()
export class TodosService implements OnModuleInit {
  constructor(
    @InjectRepository(Todo)
    private readonly todos: Repository<Todo>,
  ) {}

  async onModuleInit() {
    const count = await this.todos.count();
    if (count === 0) {
      await this.todos.save([
        this.todos.create({ text: "Naučit NestJS", hotovo: false }),
        this.todos.create({ text: "Připojit TypeORM", hotovo: false }),
        this.todos.create({ text: "Uložit do SQLite", hotovo: true }),
      ]);
    }
  }

  findAll(hotovo?: string) {
    if (hotovo === "true" || hotovo === "false") {
      return this.todos.find({
        where: { hotovo: hotovo === "true" },
        order: { id: "ASC" },
      });
    }
    return this.todos.find({ order: { id: "ASC" } });
  }

  async findOne(id: number) {
    const todo = await this.todos.findOne({ where: { id } });
    if (!todo) throw new NotFoundException("Nenalezeno");
    return todo;
  }

  create(dto: CreateTodoDto) {
    const todo = this.todos.create({ text: dto.text.trim(), hotovo: false });
    return this.todos.save(todo);
  }

  async update(id: number, dto: UpdateTodoDto) {
    const todo = await this.findOne(id);
    if (dto.text !== undefined) todo.text = dto.text.trim();
    if (dto.hotovo !== undefined) todo.hotovo = dto.hotovo;
    return this.todos.save(todo);
  }

  async remove(id: number) {
    const todo = await this.findOne(id);
    await this.todos.remove(todo);
  }
}
