import Axios from "axios";

const backendURL = process.env.REACT_APP_BACKEND_URL || "https://backend.sorobix.xyz";

const unexpectedError = {
  status: false,
  message: "Unexpected error! Please try again.",
};

function normalizeError(err) {
  if (!err.response) {
    return unexpectedError;
  }
  if (err.response.status === 500 || err.response.status === 401) {
    return unexpectedError;
  }
  return err.response.data || unexpectedError;
}

export default class Api {
  async generateKey() {
    try {
      const resp = await Axios.post(`${backendURL}/api/account`, {
        username: "sorobix",
      });
      return resp.data;
    } catch (err) {
      return normalizeError(err);
    }
  }

  async formatCode(data) {
    try {
      const resp = await Axios.post(`${backendURL}/formatter`, data);
      return resp;
    } catch (err) {
      return err.response || { status: 0, data: unexpectedError };
    }
  }

  async deployContract(data) {
    try {
      const resp = await Axios.post(`${backendURL}/api/deploy`, data);
      return resp.data;
    } catch (err) {
      return normalizeError(err);
    }
  }

  async compileContract(data) {
    try {
      const resp = await Axios.post(`${backendURL}/api/compile`, data);
      return resp.data;
    } catch (err) {
      return normalizeError(err);
    }
  }

  async invokeContract(data) {
    try {
      const resp = await Axios.post(`${backendURL}/api/invoke`, data);
      return resp.data;
    } catch (err) {
      return normalizeError(err);
    }
  }
}
