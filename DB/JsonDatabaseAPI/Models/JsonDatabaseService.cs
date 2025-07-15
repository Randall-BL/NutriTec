using System.IO;
using System.Text.Json;
using System;

namespace JsonDatabaseAPI.Models
{
    public class JsonDatabaseService
    {
        private readonly string _filePath;

        public JsonDatabaseService(string filePath)
        {
            _filePath = filePath;
            InitializeFile(_filePath);
        }

        private void InitializeFile(string filePath)
        {
            if (!File.Exists(filePath))
            {
                var emptyData = new DataStore();
                SaveData(emptyData);
                Console.WriteLine("Archivo JSON inicializado.");
            }
        }

        public DataStore LoadData()
        {
            var jsonData = File.ReadAllText(_filePath);
            Console.WriteLine("Datos cargados desde el JSON.");
            return JsonSerializer.Deserialize<DataStore>(jsonData);
        }

        public void SaveData(DataStore data)
        {
            var jsonData = JsonSerializer.Serialize(data, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(_filePath, jsonData);
            Console.WriteLine("Datos guardados en el JSON.");
        }
    }
}
