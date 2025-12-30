class RelayClient:
    def __init__(self, api_key: str, base_url: str = "https://api.apianlabs.com") -> None:
        self.api_key = api_key
        self.base_url = base_url

    def send_message(self, payload: dict) -> dict:
        raise NotImplementedError("Python SDK is planned. Use the Node SDK or HTTP examples for now.")

    def get_message_status(self, message_id: str) -> dict:
        raise NotImplementedError("Python SDK is planned. Use the Node SDK or HTTP examples for now.")

    def get_trace(self, message_id: str) -> dict:
        raise NotImplementedError("Python SDK is planned. Use the Node SDK or HTTP examples for now.")

    def list_webhooks(self) -> dict:
        raise NotImplementedError("Python SDK is planned. Use the Node SDK or HTTP examples for now.")
