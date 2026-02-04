import { IsUUID, IsDateString } from 'class-validator'

export class CreateAllocationDto {
  @IsUUID()
  consultantId: string

  @IsUUID()
  projectId: string

  @IsDateString()
  startTime: string

  @IsDateString()
  endTime: string
}
