require 'cgi'

module Jekyll
  module Tags
    class HoverDefTag < Liquid::Block
      def initialize(tag_name, markup, tokens)
        super
        @term = markup.strip
        if @term.length >= 2 && (quote = @term[0]) && (quote == '"' || quote == "'") && @term[-1] == quote
          @term = @term[1..-2]
        end
      end

      def render(context)
        definition = super(context).strip.gsub(/\s+/, ' ')
        term = CGI.escapeHTML(@term)
        definition = CGI.escapeHTML(definition)
        "<span class=\"hover-def\" tabindex=\"0\" role=\"note\" " \
          "data-definition=\"#{definition}\">#{term}</span>"
      end
    end
  end
end

Liquid::Template.register_tag('hoverdef', Jekyll::Tags::HoverDefTag)
