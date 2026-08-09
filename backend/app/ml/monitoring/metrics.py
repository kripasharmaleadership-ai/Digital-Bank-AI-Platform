from prometheus_client import Counter, Gauge, Histogram

prediction_count = Counter("prediction_count", "Total number of predictions")
prediction_errors = Counter("prediction_errors", "Total prediction errors")
prediction_latency = Histogram("prediction_latency_seconds", "Prediction latency in seconds")
model_version = Gauge("model_version_info", "Model version information", ["model_name", "version"])
http_request_latency = Histogram("http_request_latency_seconds", "HTTP request latency in seconds", ["endpoint", "method", "status_code"])
