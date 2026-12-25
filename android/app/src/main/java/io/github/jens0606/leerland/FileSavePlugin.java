package io.github.jens0606.leerland;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.util.Base64;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/**
 * Lets a parent save the backup file (see src/backup.ts) wherever they like: Android's own "save as"
 * screen opens, so the file can go to Downloads, a memory stick or a cloud drive the parent chooses.
 * The app itself never sends anything anywhere. The web view cannot save a file by itself.
 */
@CapacitorPlugin(name = "FileSave")
public class FileSavePlugin extends Plugin {

    @PluginMethod
    public void save(final PluginCall call) {
        String name = call.getString("name", "leerland-backup.json");
        String text = call.getString("text");
        if (text == null) {
            call.reject("nothing to save");
            return;
        }
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/json");
        intent.putExtra(Intent.EXTRA_TITLE, name);
        startActivityForResult(call, intent, "saved");
    }

    /** Where the pieces of a bigger file wait until the parent has chosen a place for it. */
    private File waiting() {
        return new File(getContext().getCacheDir(), "to-save.bin");
    }

    /**
     * One piece of a file that is not text (the parent's recordings), as base64. The pieces go to the cache and not
     * into the call that opens the "save as" screen: Android keeps the words of that call while the screen is open,
     * and an app that keeps more than about 1 MB is stopped.
     */
    @PluginMethod
    public void piece(PluginCall call) {
        String data = call.getString("data");
        if (data == null) {
            call.reject("nothing to save");
            return;
        }
        try (OutputStream os = new FileOutputStream(waiting(), !call.getBoolean("first", false))) {
            os.write(Base64.decode(data, Base64.DEFAULT));
            call.resolve();
        } catch (Exception e) {
            call.reject("could not keep the file: " + e.getMessage());
        }
    }

    /** Opens the "save as" screen for the file that was handed over in pieces. */
    @PluginMethod
    public void savePieces(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType(call.getString("type", "application/octet-stream"));
        intent.putExtra(Intent.EXTRA_TITLE, call.getString("name", "leerland-file"));
        startActivityForResult(call, intent, "savedPieces");
    }

    @ActivityCallback
    private void savedPieces(PluginCall call, ActivityResult result) {
        File from = waiting();
        if (call == null) return;
        JSObject out = new JSObject();
        if (result.getResultCode() != Activity.RESULT_OK || result.getData() == null || result.getData().getData() == null) {
            from.delete();
            out.put("saved", false);
            call.resolve(out);
            return;
        }
        Uri uri = result.getData().getData();
        try (InputStream is = new FileInputStream(from); OutputStream os = getContext().getContentResolver().openOutputStream(uri, "wt")) {
            if (os == null) {
                call.reject("could not open the file");
                return;
            }
            byte[] part = new byte[64 * 1024];
            for (int n = is.read(part); n > 0; n = is.read(part)) os.write(part, 0, n);
            os.flush();
            out.put("saved", true);
            call.resolve(out);
        } catch (Exception e) {
            call.reject("could not save: " + e.getMessage());
        } finally {
            from.delete();
        }
    }

    @ActivityCallback
    private void saved(PluginCall call, ActivityResult result) {
        if (call == null) return;
        JSObject out = new JSObject();
        if (result.getResultCode() != Activity.RESULT_OK || result.getData() == null || result.getData().getData() == null) {
            out.put("saved", false);
            call.resolve(out);
            return;
        }
        Uri uri = result.getData().getData();
        String text = call.getString("text", "");
        try (OutputStream os = getContext().getContentResolver().openOutputStream(uri, "wt")) {
            if (os == null) {
                call.reject("could not open the file");
                return;
            }
            os.write(text.getBytes(StandardCharsets.UTF_8));
            os.flush();
            out.put("saved", true);
            call.resolve(out);
        } catch (Exception e) {
            call.reject("could not save: " + e.getMessage());
        }
    }
}
