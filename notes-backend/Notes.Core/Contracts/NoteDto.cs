namespace Notes.Core.Contracts;

public record NoteDto(Guid Id, String Title, String Content, DateTime CreatedAt,  DateTime UpdatedAt);