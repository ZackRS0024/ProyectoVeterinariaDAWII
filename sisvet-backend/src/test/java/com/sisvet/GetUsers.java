package com.sisvet;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

public class GetUsers {
    public static void main(String[] args) {
        String connectionUrl = "jdbc:sqlserver://localhost:1433;databaseName=SisVetDB;integratedSecurity=true;encrypt=true;trustServerCertificate=true";
        try {
            Class.forName("com.microsoft.sqlserver.jdbc.SQLServerDriver");
            try (Connection con = DriverManager.getConnection(connectionUrl);
                 Statement stmt = con.createStatement()) {
                
                System.out.println("--- SYSTEM USERS ---");
                try (ResultSet rs = stmt.executeQuery("SELECT id_usuario, username, email, estado FROM usuario")) {
                    while (rs.next()) {
                        System.out.printf("ID: %d | Username: %s | Email: %s | Estado: %b%n",
                                rs.getInt("id_usuario"),
                                rs.getString("username"),
                                rs.getString("email"),
                                rs.getBoolean("estado"));
                    }
                }

                System.out.println("\n--- USER ROLES ---");
                try (ResultSet rs = stmt.executeQuery(
                        "SELECT u.username, r.nombre FROM usuario u " +
                        "JOIN usuario_rol ur ON u.id_usuario = ur.id_usuario " +
                        "JOIN rol r ON ur.id_rol = r.id_rol")) {
                    while (rs.next()) {
                        System.out.printf("Username: %s | Rol: %s%n",
                                rs.getString("username"),
                                rs.getString("nombre"));
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
