package io.github.jens0606.leerland;

import android.Manifest;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognitionSupport;
import android.speech.RecognitionSupportCallback;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import androidx.annotation.NonNull;
import androidx.annotation.RequiresApi;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * Lets the app listen to a child reading out loud, ON THE TABLET ONLY.
 *
 * Only Android's on-device recogniser is used (Android 13 and newer): the sound
 * is turned into words by the tablet itself, with no internet, and nothing is
 * recorded or stored by the app. On older Android versions, or when no offline
 * speech pack is installed, isAvailable says so and the game falls back to
 * "read it, then tap I read it". The ordinary (online) recogniser is never used.
 */
@CapacitorPlugin(
    name = "OnDeviceSpeech",
    permissions = { @Permission(alias = "microphone", strings = { Manifest.permission.RECORD_AUDIO }) }
)
public class OnDeviceSpeechPlugin extends Plugin {

    /** The order of choice for each language; the first one the tablet has a pack for wins. */
    private static List<String> preferred(String language) {
        List<String> out = new ArrayList<>();
        if ("af".equals(language)) {
            out.add("af-ZA");
        } else {
            out.add("en-ZA");
            out.add("en-GB");
            out.add("en-US");
        }
        return out;
    }

    private SpeechRecognizer recognizer;

    @PluginMethod
    public void isAvailable(final PluginCall call) {
        final String language = call.getString("language", "en");
        final JSObject out = new JSObject();
        out.put("permission", getPermissionState("microphone").toString());
        if (Build.VERSION.SDK_INT < 33) {
            out.put("available", false);
            out.put("reason", "old-android");
            call.resolve(out);
            return;
        }
        getActivity().runOnUiThread(() -> {
            if (Build.VERSION.SDK_INT >= 33) checkPack(language, out, call);
        });
    }

    @RequiresApi(33)
    private void checkPack(final String language, final JSObject out, final PluginCall call) {
        final Context context = getContext();
        try {
            if (!SpeechRecognizer.isOnDeviceRecognitionAvailable(context)) {
                out.put("available", false);
                out.put("reason", "no-recogniser");
                call.resolve(out);
                return;
            }
            final SpeechRecognizer checker = SpeechRecognizer.createOnDeviceSpeechRecognizer(context);
            Intent intent = recogniserIntent(preferred(language).get(0));
            checker.checkRecognitionSupport(
                intent,
                context.getMainExecutor(),
                new RecognitionSupportCallback() {
                    @Override
                    public void onSupportResult(@NonNull RecognitionSupport support) {
                        List<String> installed = support.getInstalledOnDeviceLanguages();
                        String tag = null;
                        for (String want : preferred(language)) {
                            for (String have : installed) {
                                if (have.equalsIgnoreCase(want)) {
                                    tag = have;
                                    break;
                                }
                            }
                            if (tag != null) break;
                        }
                        if (tag == null) {
                            // a pack of the same language in another country will do (en-AU, en-IN ...)
                            for (String have : installed) {
                                if (have.toLowerCase(Locale.ROOT).startsWith(language)) {
                                    tag = have;
                                    break;
                                }
                            }
                        }
                        out.put("available", tag != null);
                        if (tag != null) out.put("tag", tag);
                        else out.put("reason", "no-pack");
                        checker.destroy();
                        call.resolve(out);
                    }

                    @Override
                    public void onError(int error) {
                        out.put("available", false);
                        out.put("reason", "no-pack");
                        checker.destroy();
                        call.resolve(out);
                    }
                }
            );
        } catch (Exception e) {
            out.put("available", false);
            out.put("reason", "no-recogniser");
            call.resolve(out);
        }
    }

    @PluginMethod
    public void requestMicrophone(PluginCall call) {
        if (getPermissionState("microphone") == PermissionState.GRANTED) {
            JSObject out = new JSObject();
            out.put("granted", true);
            call.resolve(out);
            return;
        }
        requestPermissionForAlias("microphone", call, "microphoneResult");
    }

    @PermissionCallback
    private void microphoneResult(PluginCall call) {
        JSObject out = new JSObject();
        out.put("granted", getPermissionState("microphone") == PermissionState.GRANTED);
        call.resolve(out);
    }

    @PluginMethod
    public void start(final PluginCall call) {
        if (Build.VERSION.SDK_INT < 33) {
            call.reject("old-android");
            return;
        }
        if (getPermissionState("microphone") != PermissionState.GRANTED) {
            call.reject("denied");
            return;
        }
        final String tag = call.getString("language", "en-ZA");
        getActivity().runOnUiThread(() -> {
            try {
                if (Build.VERSION.SDK_INT >= 33) listen(tag);
                call.resolve();
            } catch (Exception e) {
                call.reject("no-recogniser");
            }
        });
    }

    @RequiresApi(33)
    private void listen(String tag) {
        destroyRecognizer();
        recognizer = SpeechRecognizer.createOnDeviceSpeechRecognizer(getContext());
        recognizer.setRecognitionListener(new RecognitionListener() {
            @Override public void onReadyForSpeech(Bundle params) {}
            @Override public void onBeginningOfSpeech() {}
            @Override public void onRmsChanged(float rmsdB) {}
            @Override public void onBufferReceived(byte[] buffer) {}
            @Override public void onEndOfSpeech() {}
            @Override public void onEvent(int eventType, Bundle params) {}

            @Override
            public void onPartialResults(Bundle partialResults) {
                String text = best(partialResults);
                if (text != null) notifyListeners("partial", text(text));
            }

            @Override
            public void onResults(Bundle results) {
                String text = best(results);
                notifyListeners("final", text(text == null ? "" : text));
                notifyListeners("end", new JSObject());
            }

            @Override
            public void onError(int error) {
                // no speech heard / nothing understood is not a problem: it is simply the end
                if (error == SpeechRecognizer.ERROR_NO_MATCH || error == SpeechRecognizer.ERROR_SPEECH_TIMEOUT) {
                    notifyListeners("final", text(""));
                    notifyListeners("end", new JSObject());
                } else {
                    JSObject o = new JSObject();
                    o.put("message", "error " + error);
                    notifyListeners("error", o);
                }
            }
        });
        recognizer.startListening(recogniserIntent(tag));
    }

    @PluginMethod
    public void stop(final PluginCall call) {
        getActivity().runOnUiThread(() -> {
            if (recognizer != null) recognizer.stopListening();
            call.resolve();
        });
    }

    @PluginMethod
    public void cancel(final PluginCall call) {
        getActivity().runOnUiThread(() -> {
            destroyRecognizer();
            call.resolve();
        });
    }

    @Override
    protected void handleOnDestroy() {
        destroyRecognizer();
    }

    private void destroyRecognizer() {
        if (recognizer != null) {
            recognizer.cancel();
            recognizer.destroy();
            recognizer = null;
        }
    }

    private static JSObject text(String s) {
        JSObject o = new JSObject();
        o.put("text", s);
        return o;
    }

    private static String best(Bundle bundle) {
        if (bundle == null) return null;
        ArrayList<String> list = bundle.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        return list == null || list.isEmpty() ? null : list.get(0);
    }

    private Intent recogniserIntent(String tag) {
        Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, tag);
        intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        // never use the network: the sound stays on the tablet
        intent.putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, true);
        intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        // a child pauses between words: wait a little before deciding it is over
        intent.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 2500L);
        intent.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 2000L);
        intent.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getContext().getPackageName());
        return intent;
    }
}
