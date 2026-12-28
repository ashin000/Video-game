package app.lastseen.india;

import android.app.Activity;
import android.os.Bundle;
import android.os.Build;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.content.res.AssetFileDescriptor;
import android.net.Uri;
import android.widget.FrameLayout;
import java.io.*;
import java.util.*;

public final class GameActivity extends Activity {
    private static final String HOST = "field.lastseen.invalid";
    private WebView game;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xff081011);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v, w) -> {
                android.graphics.Insets i=w.getInsets(WindowInsets.Type.systemBars()|
                    WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());
                v.setPadding(i.left,i.top,i.right,i.bottom);
                return w;
            });
        }
        game = new WebView(this);
        root.addView(game, -1, -1);
        setContentView(root);
        game.setBackgroundColor(0xff081011);
        game.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings cfg = game.getSettings();
        cfg.setJavaScriptEnabled(true);
        cfg.setDomStorageEnabled(true);
        cfg.setAllowContentAccess(false);
        cfg.setAllowFileAccess(false);
        cfg.setMediaPlaybackRequiresUserGesture(false);
        cfg.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        cfg.setTextZoom(100);
        game.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) {
                String url=r.getUrl().toString();
                String origin="https://"+HOST+"/";
                return !r.isForMainFrame() || !(url.equals(origin+"index.html") ||
                        url.equals(origin+"classic.html") || url.equals(origin+"cold.html"));
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView w, WebResourceRequest r) {
                return asset(r);
            }
        });
        game.loadUrl("https://"+HOST+"/index.html");
    }

    private WebResourceResponse miss() {
        return new WebResourceResponse("text/plain","utf-8",404,"Missing",null,
            new ByteArrayInputStream(new byte[0]));
    }

    // The origin is entirely virtual. Byte ranges let WebView scrub uncompressed APK assets.
    private WebResourceResponse asset(WebResourceRequest req) {
        Uri uri=req.getUrl();
        if (!HOST.equals(uri.getHost()) || !"https".equals(uri.getScheme())) return miss();
        String path=uri.getPath();
        if (path==null || !path.matches("/[a-zA-Z0-9_./-]+") || path.contains("..")) return miss();
        path=path.substring(1);
        try {
            if (path.endsWith(".mp4")) {
                long length;
                try (AssetFileDescriptor afd = getAssets().openFd(path)) { length=afd.getLength(); }
                long start=0, stop=length-1;
                boolean part=false;
                for (Map.Entry<String,String> entry:req.getRequestHeaders().entrySet()) {
                    if (!"Range".equalsIgnoreCase(entry.getKey())) continue;
                    String range=entry.getValue();
                    if (range.matches("bytes=[0-9]+-[0-9]*")) {
                        String[] pair=range.substring(6).split("-",-1);
                        start=Long.parseLong(pair[0]);
                        if (pair[1].length()>0) stop=Math.min(stop, Long.parseLong(pair[1]));
                        part=true;
                    }
                }
                if(start>stop) return miss();
                long bytes=stop-start+1;
                Map<String,String> hdr=new HashMap<>();
                hdr.put("Accept-Ranges","bytes");
                hdr.put("Content-Length",Long.toString(bytes));
                if(part) hdr.put("Content-Range","bytes "+start+"-"+stop+"/"+length);
                InputStream in=getAssets().open(path,android.content.res.AssetManager.ACCESS_RANDOM);
                try {
                    for(long pos=0;pos<start;){
                        long skipped=in.skip(start-pos);
                        if (skipped<=0) throw new EOFException();
                        pos+=skipped;
                    }
                } catch(IOException e){ in.close(); throw e; }
                return new WebResourceResponse("video/mp4",null,part?206:200,part?"Partial Content":"OK",hdr,new Slice(in,bytes));
            }
            String type=path.endsWith(".html")?"text/html":path.endsWith(".js")?"application/javascript":
                path.endsWith(".css")?"text/css":path.endsWith(".webp")?"image/webp":
                path.endsWith(".woff2")?"font/woff2":path.endsWith(".ogg")?"audio/ogg":"text/plain";
            boolean txt=type.startsWith("text")||path.endsWith(".js");
            return new WebResourceResponse(type,txt?"UTF-8":null,getAssets().open(path));
        } catch (IOException|NumberFormatException e) { return miss(); }
    }
    static final class Slice extends FilterInputStream {
        long left;
        Slice(InputStream in,long n){super(in);left=n;}
        @Override public int read(byte[] b,int off,int len) throws IOException {
            if(left==0)return -1;
            int n=super.read(b,off,(int)Math.min(left,len));
            if(n>0)left-=n;
            return n;
        }
        @Override public int read() throws IOException {
            if(left==0)return -1;
            int c=super.read(); if(c!=-1)left--; return c;
        }
        @Override public int available() throws IOException {return (int)Math.min(left,super.available());}
    }
    @Override public void onBackPressed(){
        game.evaluateJavascript("window.deviceBack ? window.deviceBack() : false",v->{
            if (!"true".equals(v)) moveTaskToBack(true);
        });
    }
    @Override protected void onPause(){game.evaluateJavascript("if(window.hush)window.hush()",null);game.onPause();super.onPause();}
    @Override protected void onResume(){super.onResume();game.onResume();}
    @Override protected void onDestroy(){game.destroy();super.onDestroy();}
}
