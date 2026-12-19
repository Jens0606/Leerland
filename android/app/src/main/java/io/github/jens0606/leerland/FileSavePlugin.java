package io.github.jens0606.leerland;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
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
