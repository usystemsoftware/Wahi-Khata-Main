using System.Net.Http.Headers;

namespace Wahi_khata.Services
{
    public class SmsService
    {
        private readonly IConfiguration _config;
        private readonly HttpClient _http;

        public SmsService(IConfiguration config)
        {
            _config = config;
            _http = new HttpClient();
        }

        public async Task<bool> SendSms(string mobile, string message)
        {
            var apiKey = _config["Sms:ApiKey"];

            if (string.IsNullOrWhiteSpace(apiKey))
                throw new Exception("SMS API Key missing in appsettings.json");

            var url = "https://www.fast2sms.com/dev/bulkV2";

            var data = new Dictionary<string, string>
            {
                { "message", message },
                { "language", "english" },
                { "route", "q" },
                { "numbers", mobile }
            };

            var req = new HttpRequestMessage(HttpMethod.Post, url)
            {
                Content = new FormUrlEncodedContent(data)
            };

            // Required Fast2SMS header
            req.Headers.Add("authorization", apiKey);
            req.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

            var res = await _http.SendAsync(req);

            // Optionally log errors
            if (!res.IsSuccessStatusCode)
            {
                var errorBody = await res.Content.ReadAsStringAsync();
                Console.WriteLine("SMS Error: " + errorBody);
            }

            return res.IsSuccessStatusCode;
        }
    }
}
