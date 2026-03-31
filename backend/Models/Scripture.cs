using System.Text.Json.Serialization;

namespace Backend.Models;

public class ScriptureData
{
    [JsonPropertyName("books")]
    public List<Book> Books { get; set; } = [];
}

public class Book
{
    [JsonPropertyName("book")]
    public string Name { get; set; } = "";

    [JsonPropertyName("chapters")]
    public List<Chapter> Chapters { get; set; } = [];
}

public class Chapter
{
    [JsonPropertyName("chapter")]
    public int Number { get; set; }

    [JsonPropertyName("reference")]
    public string Reference { get; set; } = "";

    [JsonPropertyName("verses")]
    public List<Verse> Verses { get; set; } = [];
}

public class Verse
{
    [JsonPropertyName("reference")]
    public string Reference { get; set; } = "";

    [JsonPropertyName("text")]
    public string Text { get; set; } = "";

    [JsonPropertyName("verse")]
    public int Number { get; set; }
}
