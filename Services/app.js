const API_URL = "https://apimodul-5-bjul.vercel.app/api/";

$.ajaxSetup({
  xhrFields: {
    withCredentials: true,
  },
  beforeSend: function (xhr) {
    const token = localStorage.getItem("accessToken");
    if (token) {
      xhr.setRequestHeader("Authorization", "Bearer " + token);
    }
  },
});

$(document).ajaxError(function (event, jqXHR, ajaxSettings, thrownError) {
  if (jqXHR.status === 401 && ajaxSettings.url !== API_URL + "auth/refresh") {
    return $.ajax({
      url: API_URL + "auth/refresh",
      method: "POST",
      xhrFields: {
        withCredentials: true,
      },
    })
      .done(function (res) {
        localStorage.setItem("accessToken", res.accessToken);
        $.ajax(ajaxSettings);
      })
      .fail(() => AuthService.logout());
  }
  if (jqXHR.status === 403) {
    const serverMessage = jqXHR.responseJSON
      ? jqXHR.responseJSON.message
      : null;

    alert("Akses Ditolak: " + serverMessage);
  }
});
