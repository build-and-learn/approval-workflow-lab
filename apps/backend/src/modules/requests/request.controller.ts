import {
  Controller,
  Get,
  Post,
  Route,
  Body,
  Tags,
  SuccessResponse
} from "tsoa";

interface CreateRequestDto {
  title: string;
  description: string;
}

interface RequestDto {
  id: string;
  title: string;
  description: string;
  status: string;
}

@Route("requests")
@Tags("Requests")
export class RequestController extends Controller {

  @Get()
  public async getRequests(): Promise<RequestDto[]> {
    return [];
  }

  @Post()
  @SuccessResponse("201", "Created")
  public async createRequest(
    @Body() body: CreateRequestDto
  ): Promise<RequestDto> {

    this.setStatus(201);

    return {
      id: crypto.randomUUID(),
      title: body.title,
      description: body.description,
      status: "DRAFT"
    };
  }
}