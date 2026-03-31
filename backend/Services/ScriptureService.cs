using System.Text.Json;
using Backend.Models;

namespace Backend.Services;

public class ScriptureService
{
    private readonly List<FlatVerse> _flatVerses;
    private readonly ScriptureData _scriptureData;
    private readonly Random _random = new();

    public ScriptureService(string jsonPath)
    {
        var json = File.ReadAllText(jsonPath);
        _scriptureData = JsonSerializer.Deserialize<ScriptureData>(json)
            ?? throw new InvalidOperationException("Failed to parse scripture data");

        _flatVerses = Flatten(_scriptureData);
    }

    public int TotalVerses => _flatVerses.Count;

    public StructureResponse GetStructure()
    {
        return new StructureResponse
        {
            Books = _scriptureData.Books.Select(b => new BookInfo
            {
                Name = b.Name,
                Chapters = b.Chapters.Select(c => new ChapterInfo
                {
                    Number = c.Number,
                    VerseCount = c.Verses.Count
                }).ToList()
            }).ToList()
        };
    }

    public (FlatVerse target, List<FlatVerse> before, List<FlatVerse> after) GetRandomVerseWithContext(int contextSize = 3)
    {
        var index = _random.Next(_flatVerses.Count);
        var target = _flatVerses[index];

        var before = _flatVerses
            .Skip(Math.Max(0, index - contextSize))
            .Take(Math.Min(contextSize, index))
            .ToList();

        var after = _flatVerses
            .Skip(index + 1)
            .Take(Math.Min(contextSize, _flatVerses.Count - index - 1))
            .ToList();

        return (target, before, after);
    }

    public (FlatVerse target, List<FlatVerse> before, List<FlatVerse> after) GetVerseWithContext(int absoluteIndex, int contextSize = 3)
    {
        var target = _flatVerses[absoluteIndex];

        var before = _flatVerses
            .Skip(Math.Max(0, absoluteIndex - contextSize))
            .Take(Math.Min(contextSize, absoluteIndex))
            .ToList();

        var after = _flatVerses
            .Skip(absoluteIndex + 1)
            .Take(Math.Min(contextSize, _flatVerses.Count - absoluteIndex - 1))
            .ToList();

        return (target, before, after);
    }

    public FlatVerse? FindVerse(string book, int chapter, int verse)
    {
        return _flatVerses.FirstOrDefault(v =>
            v.BookName == book && v.Chapter == chapter && v.VerseNumber == verse);
    }

    public GuessResponse CalculateScore(int actualIndex, string guessBook, int guessChapter, int guessVerse)
    {
        var guessedVerse = FindVerse(guessBook, guessChapter, guessVerse);
        if (guessedVerse == null)
            throw new ArgumentException($"Invalid guess: {guessBook} {guessChapter}:{guessVerse}");

        var actualVerse = _flatVerses[actualIndex];
        var distance = Math.Abs(actualIndex - guessedVerse.AbsoluteIndex);
        var score = distance == 0 ? 0 : (int)Math.Min(5000, Math.Round(1000 * Math.Log(distance + 1)));

        return new GuessResponse
        {
            Distance = distance,
            Score = score,
            ActualReference = actualVerse.Reference,
            GuessReference = guessedVerse.Reference,
            GuessAbsoluteIndex = guessedVerse.AbsoluteIndex,
            ActualAbsoluteIndex = actualIndex
        };
    }

    private static List<FlatVerse> Flatten(ScriptureData data)
    {
        var flat = new List<FlatVerse>();
        var index = 0;

        foreach (var book in data.Books)
        {
            foreach (var chapter in book.Chapters)
            {
                foreach (var verse in chapter.Verses)
                {
                    flat.Add(new FlatVerse
                    {
                        AbsoluteIndex = index++,
                        BookName = book.Name,
                        Chapter = chapter.Number,
                        VerseNumber = verse.Number,
                        Reference = verse.Reference,
                        Text = verse.Text
                    });
                }
            }
        }

        return flat;
    }
}
