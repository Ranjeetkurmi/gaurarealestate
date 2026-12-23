package com.gaura.crm;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication
public class GauraCrmApplication {

 public static void main(String[] args) {

  System.out.println("MYSQLHOST exists: "
          + (System.getenv("MYSQLHOST") != null));

  System.out.println("MYSQLPORT exists: "
          + (System.getenv("MYSQLPORT") != null));

  System.out.println("MYSQLDATABASE exists: "
          + (System.getenv("MYSQLDATABASE") != null));

  System.out.println("MYSQLUSER exists: "
          + (System.getenv("MYSQLUSER") != null));

  System.out.println("MYSQLPASSWORD exists: "
          + (System.getenv("MYSQLPASSWORD") != null));

  System.out.println("SPRING_DATASOURCE_URL exists: " + (System.getenv("SPRING_DATASOURCE_URL") != null));
  System.out.println("SPRING_DATASOURCE_USERNAME exists: " + (System.getenv("SPRING_DATASOURCE_USERNAME") != null));
  System.out.println("SPRING_DATASOURCE_PASSWORD exists: " + (System.getenv("SPRING_DATASOURCE_PASSWORD") != null));

  // Print BEFORE Spring Boot starts
  System.out.println("================================");
  System.out.println("RAILWAY ENVIRONMENT CHECK");
  System.out.println("================================");

  String value = System.getenv("MY_CUSTOM_VALUE");
  String port = System.getenv("PORT");

  System.out.println("MY_CUSTOM_VALUE = " + value);
  System.out.println("PORT = " + port);

  System.out.println("================================");

  // Start Spring Boot
  SpringApplication.run(GauraCrmApplication.class, args);

 }
}
