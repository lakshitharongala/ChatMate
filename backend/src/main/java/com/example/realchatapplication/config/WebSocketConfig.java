package com.example.realchatapplication.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Value("${frontend.urls}")
    private String[] allowedOrigins;

    @Override
    public void configureClientInboundChannel(
        org.springframework.messaging.simp.config.ChannelRegistration registration) {

        registration.interceptors(new org.springframework.messaging.support.ChannelInterceptor() {

            @Override
            public org.springframework.messaging.Message<?> preSend(
                org.springframework.messaging.Message<?> message,
                org.springframework.messaging.MessageChannel channel) {

                var accessor = org.springframework.messaging.support.MessageHeaderAccessor.getAccessor(
                    message,
                    org.springframework.messaging.simp.stomp.StompHeaderAccessor.class
                );

                if (accessor == null) {
                    return message;
                }

                var command = accessor.getCommand();
                String destination = accessor.getDestination();

                if (command == org.springframework.messaging.simp.stomp.StompCommand.SUBSCRIBE) {
                    if (accessor.getUser() == null ||
                        !("/topic/public".equals(destination) ||
                          "/user/queue/private".equals(destination))) {
                        throw new org.springframework.security.access.AccessDeniedException("Subscription denied");
                    }
                }

                if (command == org.springframework.messaging.simp.stomp.StompCommand.SEND) {
                    if (accessor.getUser() == null ||
                        !("/app/chat.addUser".equals(destination) ||
                          "/app/chat.sendMessage".equals(destination) ||
                          "/app/chat.sendPrivateMessage".equals(destination))) {
                        throw new org.springframework.security.access.AccessDeniedException("Message denied");
                    }
                }

                return message;
            }
        });
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry config) {

        //enable simple broker for group and user-specific/private chat
        config.enableSimpleBroker("/topic", "/queue");
        config.setApplicationDestinationPrefixes("/app");
        config.setUserDestinationPrefix("/user");
    }


    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {

        registry.addEndpoint("/ws")
                .setAllowedOrigins(allowedOrigins)
                .withSockJS();
    }
}

