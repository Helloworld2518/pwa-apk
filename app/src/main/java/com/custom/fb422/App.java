package com.custom.fb422;

import android.app.Application;
import android.util.Log;
import org.conscrypt.Conscrypt;
import java.security.Security;

public class App extends Application {
    private static final String TAG = "Fb422App";

    @Override
    public void onCreate() {
        super.onCreate();
        try {
            Security.insertProviderAt(Conscrypt.newProvider(), 1);
            Log.i(TAG, "Conscrypt TLS provider berhasil didaftarkan.");
        } catch (Throwable t) {
            Log.w(TAG, "Gagal memuat Conscrypt: " + t.getMessage());
        }
    }
}