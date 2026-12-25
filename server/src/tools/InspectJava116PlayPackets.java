import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Prints an official server Play packet registration table for releases with
 * Mojang mappings. Handles the 1.14.4 enum's direct BiMap layout and the later
 * ConnectionProtocol$PacketSet layout.
 *
 * Usage: java -cp server.jar;tools InspectJava116PlayPackets server.txt
 * The server jar must precede this class directory on the class path.
 */
public final class InspectJava116PlayPackets {
  private static final Pattern CLASS_MAPPING = Pattern.compile("^([^\\s]+) -> ([^:]+):$");
  private static final Pattern MEMBER_MAPPING = Pattern.compile("^\\s+(.+?)\\s+([^\\s]+) -> ([^\\s]+)$");

  public static void main(String[] args) throws Exception {
    if (args.length != 1) throw new IllegalArgumentException("expected the official server mappings file");
    MappingIndex mappings = new MappingIndex(Files.readString(Path.of(args[0])));
    Class<?> protocolClass = Class.forName(mappings.className("net.minecraft.network.ConnectionProtocol"));
    Object play = protocolClass.getField(mappings.memberName(
      "net.minecraft.network.ConnectionProtocol", "PLAY")).get(null);
    String protocolOwner = "net.minecraft.network.ConnectionProtocol";
    String flowField = mappings.optionalMemberName(protocolOwner, "flows");
    String packetField = flowField == null ? mappings.memberName(protocolOwner, "packets") : flowField;
    Map<?, ?> flows = (Map<?, ?>) field(protocolClass, packetField).get(play);

    String flowClassName = "net.minecraft.network.protocol.PacketFlow";
    Map<String, String> directionNames = new HashMap<>();
    for (String direction : new String[] {"SERVERBOUND", "CLIENTBOUND"}) {
      directionNames.put(mappings.memberName(flowClassName, direction), direction);
    }
    for (Map.Entry<?, ?> flow : flows.entrySet()) {
      String rawDirection = flow.getKey().toString();
      String direction = directionNames.getOrDefault(rawDirection,
        rawDirection.equals("SERVERBOUND") || rawDirection.equals("CLIENTBOUND") ? rawDirection : null);
      if (direction == null) throw new IllegalStateException("unknown packet direction " + flow.getKey());
      Object packetSet = flow.getValue();
      Map<?, ?> registrations;
      if (packetSet instanceof Map<?, ?> directRegistrations) registrations = directRegistrations;
      else {
        String packetSetClass = "net.minecraft.network.ConnectionProtocol$PacketSet";
        String packetIdField = mappings.memberName(packetSetClass, "classToId");
        registrations = (Map<?, ?>) field(packetSet.getClass(), packetIdField).get(packetSet);
      }
      System.out.println("DIRECTION\t" + direction);
      for (Map.Entry<?, ?> registration : registrations.entrySet()) {
        Object rawId = registration.getKey() instanceof Class<?> ? registration.getValue() : registration.getKey();
        Object rawPacketClass = registration.getKey() instanceof Class<?> ? registration.getKey() : registration.getValue();
        System.out.println(rawId + "\t" + mappings.namedClassName(((Class<?>) rawPacketClass).getName()));
      }
    }
  }

  private static java.lang.reflect.Field field(Class<?> type, String name) throws ReflectiveOperationException {
    java.lang.reflect.Field field = type.getDeclaredField(name);
    field.setAccessible(true);
    return field;
  }

  private static final class MappingIndex {
    private final Map<String, String> classes = new HashMap<>();
    private final Map<String, String> namedClasses = new HashMap<>();
    private final Map<String, Map<String, String>> members = new HashMap<>();

    MappingIndex(String document) {
      String currentClass = null;
      for (String line : document.split("\\R")) {
        Matcher classMatcher = CLASS_MAPPING.matcher(line);
        if (classMatcher.matches()) {
          currentClass = classMatcher.group(1);
          classes.put(currentClass, classMatcher.group(2));
          namedClasses.put(classMatcher.group(2), currentClass);
          continue;
        }
        if (currentClass == null) continue;
        Matcher memberMatcher = MEMBER_MAPPING.matcher(line);
        if (memberMatcher.matches()) {
          members.computeIfAbsent(currentClass, ignored -> new HashMap<>())
            .put(memberMatcher.group(2), memberMatcher.group(3));
        }
      }
    }

    String className(String name) {
      String result = classes.get(name);
      if (result == null) throw new IllegalArgumentException("mapping has no class " + name);
      return result;
    }

    String memberName(String owner, String name) {
      String result = members.getOrDefault(owner, Map.of()).get(name);
      if (result == null) throw new IllegalArgumentException("mapping has no member " + owner + "." + name);
      return result;
    }

    String optionalMemberName(String owner, String name) {
      return members.getOrDefault(owner, Map.of()).get(name);
    }

    String namedClassName(String obfuscatedName) {
      String result = namedClasses.get(obfuscatedName);
      if (result == null) throw new IllegalArgumentException("mapping has no official class for " + obfuscatedName);
      return result;
    }
  }
}
