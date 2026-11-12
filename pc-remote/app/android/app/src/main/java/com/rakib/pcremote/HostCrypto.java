package com.rakib.pcremote;

import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;

import javax.crypto.Cipher;
import javax.crypto.Mac;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;

/** The same key scheme the PC program and the controlling app use. */
final class HostCrypto {
    static final String ALPHABET = "ABCDEFGHJKMNPQRSTVWXYZ23456789";
    private static final SecureRandom RNG = new SecureRandom();

    private HostCrypto() {}

    static String newCode() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 16; i++) {
            if (i > 0 && i % 4 == 0) sb.append('-');
            sb.append(ALPHABET.charAt(RNG.nextInt(ALPHABET.length())));
        }
        return sb.toString();
    }

    static String normalize(String code) {
        StringBuilder sb = new StringBuilder();
        for (char c : code.toUpperCase().toCharArray()) {
            if (ALPHABET.indexOf(c) >= 0) sb.append(c);
        }
        return sb.toString();
    }

    static byte[] hmac(byte[] key, String msg) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(key, "HmacSHA256"));
            return mac.doFinal(msg.getBytes(StandardCharsets.UTF_8));
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }

    static byte[] master(String code) {
        try {
            return MessageDigest.getInstance("SHA-256").digest(("pcremote-v1|" + normalize(code)).getBytes(StandardCharsets.UTF_8));
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }

    static String hex(byte[] b) {
        StringBuilder sb = new StringBuilder(b.length * 2);
        for (byte x : b) sb.append(String.format("%02x", x));
        return sb.toString();
    }

    static String randHex(int n) {
        byte[] b = new byte[n];
        RNG.nextBytes(b);
        return hex(b);
    }

    static String topic(byte[] master) {
        return "pcr-" + hex(hmac(master, "topic")).substring(0, 32);
    }

    /** Encrypts a presence note: 12-byte nonce followed by the ciphertext. */
    static byte[] sealAnnounce(byte[] key, byte[] plain) throws Exception {
        byte[] nonce = new byte[12];
        RNG.nextBytes(nonce);
        Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
        c.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(key, "AES"), new GCMParameterSpec(128, nonce));
        byte[] ct = c.doFinal(plain);
        byte[] out = new byte[12 + ct.length];
        System.arraycopy(nonce, 0, out, 0, 12);
        System.arraycopy(ct, 0, out, 12, ct.length);
        return out;
    }

    static byte[] openAnnounce(byte[] key, byte[] sealed) throws Exception {
        Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
        c.init(Cipher.DECRYPT_MODE, new SecretKeySpec(key, "AES"), new GCMParameterSpec(128, sealed, 0, 12));
        return c.doFinal(sealed, 12, sealed.length - 12);
    }

    static byte[] unhex(String s) {
        byte[] out = new byte[s.length() / 2];
        for (int i = 0; i < out.length; i++) out[i] = (byte) Integer.parseInt(s.substring(i * 2, i * 2 + 2), 16);
        return out;
    }

    /** One direction of an encrypted session. Nonce = 4-byte direction + 8-byte counter. */
    static final class Sealer {
        private final SecretKeySpec key;
        private final int dir;
        private long counter;

        Sealer(byte[] key, int dir) {
            this.key = new SecretKeySpec(key, "AES");
            this.dir = dir;
        }

        private GCMParameterSpec next() {
            ByteBuffer n = ByteBuffer.allocate(12);
            n.putInt(dir).putLong(counter++);
            return new GCMParameterSpec(128, n.array());
        }

        synchronized byte[] seal(byte[] plain) throws Exception {
            Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
            c.init(Cipher.ENCRYPT_MODE, key, next());
            return c.doFinal(plain);
        }

        synchronized byte[] open(byte[] ct) throws Exception {
            Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
            c.init(Cipher.DECRYPT_MODE, key, next());
            return c.doFinal(ct);
        }
    }
}
