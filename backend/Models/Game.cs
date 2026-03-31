namespace Backend.Models;

public class FlatVerse
{
    public int AbsoluteIndex { get; set; }
    public string BookName { get; set; } = "";
    public int Chapter { get; set; }
    public int VerseNumber { get; set; }
    public string Reference { get; set; } = "";
    public string Text { get; set; } = "";
}

public class VerseResponse
{
    public int Round { get; set; }
    public string TargetReference { get; set; } = "";
    public string TargetText { get; set; } = "";
    public int AbsoluteIndex { get; set; }
    public List<ContextVerse> ContextBefore { get; set; } = [];
    public List<ContextVerse> ContextAfter { get; set; } = [];
}

public class ContextVerse
{
    public string Reference { get; set; } = "";
    public string Text { get; set; } = "";
}

public class GuessRequest
{
    public string Book { get; set; } = "";
    public int Chapter { get; set; }
    public int Verse { get; set; }
    public int ActualAbsoluteIndex { get; set; }
}

public class GuessResponse
{
    public int Distance { get; set; }
    public int Score { get; set; }
    public string ActualReference { get; set; } = "";
    public string GuessReference { get; set; } = "";
    public int GuessAbsoluteIndex { get; set; }
    public int ActualAbsoluteIndex { get; set; }
}

public class NewGameResponse
{
    public string GameId { get; set; } = "";
    public VerseResponse FirstVerse { get; set; } = new();
}

public class StructureResponse
{
    public List<BookInfo> Books { get; set; } = [];
}

public class BookInfo
{
    public string Name { get; set; } = "";
    public List<ChapterInfo> Chapters { get; set; } = [];
}

public class ChapterInfo
{
    public int Number { get; set; }
    public int VerseCount { get; set; }
}
